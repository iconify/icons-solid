import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bs5vd01ch.css';
import '../../css/g/gjs6zqb7z.css';
import '../../css/r/rzomu099o.css';
import '../../css/v/vlbhumbdf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="bs5vd01ch"/><path class="gjs6zqb7z"/><path class="rzomu099o"/><path class="vlbhumbdf"/><path class="bs5vd01ch"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:popcorn-duotone"} {...others} />);
}

export default Component;
