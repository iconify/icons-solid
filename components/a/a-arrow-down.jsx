import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/q3enxi26r.css';
import '../../css/a/a601jwkvg.css';
import '../../css/c/c-dsr8byf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="q3enxi26r wm-shadow"/><path class="a601jwkvg wm-shadow"/><path class="c-dsr8byf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:a-arrow-down"} {...others} />);
}

export default Component;
