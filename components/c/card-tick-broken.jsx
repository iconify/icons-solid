import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/ms69qzc1g.css';
import '../../css/n/nt_1ydb0w.css';
import '../../css/z/zo7_-_btx.css';
import '../../css/q/qa-o63bmg.css';
import '../../css/h/h2h8ltbrw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ms69qzc1g"/><path class="nt_1ydb0w"/><path class="zo7_-_btx"/><path class="qa-o63bmg"/><path class="h2h8ltbrw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-tick-broken"} {...others} />);
}

export default Component;
