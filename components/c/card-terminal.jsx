import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gcj-0gbix.css';
import '../../css/s/suthabvlp.css';
import '../../css/q/q29sxv9ws.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="gcj-0gbix"/><rect class="suthabvlp"/><path class="q29sxv9ws"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:card-terminal"} {...others} />);
}

export default Component;
