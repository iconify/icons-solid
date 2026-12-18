import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v23yydbcm.css';
import '../../css/q/qaqtgfb1e.css';
import '../../css/g/gw3wqte7u.css';
import '../../css/g/g2xlnbb2m.css';
import '../../css/y/ynwlmubms.css';
import '../../css/z/zeqcvgbvx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v23yydbcm"/><rect class="qaqtgfb1e"/><path class="gw3wqte7u"/><circle class="g2xlnbb2m"/><circle class="ynwlmubms"/><path class="zeqcvgbvx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:connected-car"} {...others} />);
}

export default Component;
