from pyteal import *

def approval_program():

    total_key = Bytes("TOTAL")
    paid_key = Bytes("PAID")
    member_count_key = Bytes("MEMBER_COUNT")
    completed_key = Bytes("COMPLETED")

    total = App.globalGet(total_key)
    paid = App.globalGet(paid_key)

    # On Create
    on_create = Seq([
        Assert(Txn.application_args.length() == Int(2)),
        App.globalPut(total_key, Btoi(Txn.application_args[0])),
        App.globalPut(member_count_key, Btoi(Txn.application_args[1])),
        App.globalPut(paid_key, Int(0)),
        App.globalPut(completed_key, Int(0)),
        Return(Int(1))
    ])

    # On Payment
    on_payment = Seq([
        App.globalPut(paid_key, paid + Txn.amount()),
        If(paid + Txn.amount() >= total)
        .Then(App.globalPut(completed_key, Int(1))),
        Return(Int(1))
    ])

    return Cond(
        [Txn.application_id() == Int(0), on_create],
        [Txn.on_completion() == OnComplete.NoOp, on_payment]
    )

if __name__ == "__main__":
    print(compileTeal(approval_program(), Mode.Application, version=6))
