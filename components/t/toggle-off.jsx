import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/asswoyuel.css';
import '../../css/c/cna48gb8h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="asswoyuel"/><path class="cna48gb8h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:toggle-off"} {...others} />);
}

export default Component;
