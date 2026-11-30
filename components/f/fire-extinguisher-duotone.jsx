import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fka117bcb.css';
import '../../css/j/jq04q4dsw.css';
import '../../css/a/au8vmqfwt.css';
import '../../css/l/lgpwkabnb.css';
import '../../css/c/c9_wa-bzd.css';
import '../../css/c/cbhkvd6hc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="fka117bcb"/><path class="jq04q4dsw"/><path class="au8vmqfwt"/><path class="lgpwkabnb"/><path class="c9_wa-bzd"/><path class="cbhkvd6hc"/><path class="fka117bcb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:fire-extinguisher-duotone"} {...others} />);
}

export default Component;
