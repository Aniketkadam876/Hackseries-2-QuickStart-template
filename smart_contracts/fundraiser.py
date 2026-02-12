from pyteal import *

def approval_program():

    goal_key = Bytes("GOAL")
    total_key = Bytes("TOTAL")
    deadline_key = Bytes("DEADLINE")
    creator_key = Bytes("CREATOR")

    goal = App.globalGet(goal_key)
    total = App.globalGet(total_key)
    deadline = App.globalGet(deadline_key)

    on_create = Seq([
        App.globalPut(goal_key, Btoi(Txn.application_args[0])),
        App.globalPut(deadline_key, Btoi(Txn.application_args[1])),
        App.globalPut(total_key, Int(0)),
        App.globalPut(creator_key, Txn.sender()),
        Return(Int(1))
    ])

    on_donate = Seq([
        App.globalPut(total_key, total + Txn.amount()),
        Return(Int(1))
    ])

    on_claim = Seq([
        Assert(total >= goal),
        Assert(Txn.sender() == App.globalGet(creator_key)),
        Return(Int(1))
    ])

    on_refund = Seq([
        Assert(Global.latest_timestamp() > deadline),
        Assert(total < goal),
        Return(Int(1))
    ])

    return Cond(
        [Txn.application_id() == Int(0), on_create],
        [Txn.application_args[0] == Bytes("donate"), on_donate],
        [Txn.application_args[0] == Bytes("claim"), on_claim],
        [Txn.application_args[0] == Bytes("refund"), on_refund],
    )

if __name__ == "__main__":
    print(compileTeal(approval_program(), Mode.Application, version=6))
