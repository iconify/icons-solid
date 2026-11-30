import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hzgy_hwmh.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jqq_o1bvl.css';
import '../../css/w/wlwb-_mrg.css';
import '../../css/i/iqdfgrbsv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hzgy_hwmh secondary"/><g class="dt0cm9dhy primary"><path class="jqq_o1bvl"/><path class="wlwb-_mrg"/><path class="iqdfgrbsv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:message-cog-duo"} {...others} />);
}

export default Component;
