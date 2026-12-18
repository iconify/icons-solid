import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n97d7xeyd.css';
import '../../css/f/fpzlt2bce.css';
import '../../css/e/et7zqubme.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n97d7xeyd"/><path class="fpzlt2bce"/><path class="et7zqubme"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:call-redirect"} {...others} />);
}

export default Component;
