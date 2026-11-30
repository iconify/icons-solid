import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/ezcwvzgco.css';
import '../../css/z/zg21cs7lx.css';
import '../../css/f/fgi3kmdir.css';
import '../../css/r/r772tp36f.css';
import '../../css/x/xy48-nbdn.css';
import '../../css/u/usp9kmb3n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ezcwvzgco"/><path class="zg21cs7lx"/><path class="fgi3kmdir"/><path class="r772tp36f"/><path class="xy48-nbdn"/><path class="usp9kmb3n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:circle-fading-check"} {...others} />);
}

export default Component;
