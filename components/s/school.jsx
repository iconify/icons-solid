import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/u/uejldpbot.css';
import '../../css/a/a28rn88gr.css';
import '../../css/k/ked7ku69o.css';
import '../../css/o/o_ax8tzvr.css';
import '../../css/f/fgnx7xb_x.css';
import '../../css/c/chg27ubgu.css';
import '../../css/f/fgtwd8buw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="uejldpbot wm-shadow"/><path class="a28rn88gr wm-shadow"/><path class="ked7ku69o"/><path class="o_ax8tzvr"/><path class="fgnx7xb_x"/><path class="chg27ubgu"/><path class="fgtwd8buw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:school"} {...others} />);
}

export default Component;
