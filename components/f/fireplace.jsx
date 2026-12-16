import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/e/ex76tbcsf.css';
import '../../css/g/g7pq0mbbk.css';
import '../../css/j/jnspu50dt.css';
import '../../css/y/yyg9ifb6v.css';
import '../../css/i/irjxamx0h.css';
import '../../css/m/mgmytygdg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="ex76tbcsf wm-shadow"/><path class="g7pq0mbbk wm-shadow"/><path class="jnspu50dt"/><path class="yyg9ifb6v"/><path class="irjxamx0h"/><path class="mgmytygdg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:fireplace"} {...others} />);
}

export default Component;
