import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/c71a0vbho.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wb31389nh.css';
import '../../css/f/fn_2s9uxv.css';
import '../../css/j/jpb4mqiqq.css';
import '../../css/c/cdm4kqhab.css';
import '../../css/h/hib46ovyx.css';
import '../../css/a/am2yghb7y.css';
import '../../css/q/qjzyurbpi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="c71a0vbho secondary"/><g class="dt0cm9dhy primary"><path class="wb31389nh"/><path class="fn_2s9uxv"/><path class="jpb4mqiqq"/><path class="cdm4kqhab"/><path class="hib46ovyx"/><path class="am2yghb7y"/><path class="qjzyurbpi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:brain-off-duo"} {...others} />);
}

export default Component;
