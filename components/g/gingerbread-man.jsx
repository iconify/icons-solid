import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/j/joardtbbe.css';
import '../../css/u/ugx87ubwf.css';
import '../../css/f/fkph_wbgl.css';
import '../../css/m/mry-dqbqe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="joardtbbe wm-shadow"/><path class="ugx87ubwf wm-shadow"/><path class="fkph_wbgl"/><path class="mry-dqbqe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:gingerbread-man"} {...others} />);
}

export default Component;
