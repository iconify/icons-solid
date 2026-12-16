import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/wmel8wbdw.css';
import '../../css/v/v06svmbzp.css';
import '../../css/g/g805e4bpi.css';
import '../../css/y/y7bq2zb7e.css';
import '../../css/f/fsfqb8_0x.css';
import '../../css/m/m1stc11ck.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow wmel8wbdw"/><path class="v06svmbzp wm-shadow"/><path class="g805e4bpi"/><path class="y7bq2zb7e"/><path class="fsfqb8_0x"/><path class="m1stc11ck"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:wheat"} {...others} />);
}

export default Component;
