import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bg2ejdbaq.css';
import '../../css/u/u2lqqn7tv.css';
import '../../css/l/levsxzrys.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="bg2ejdbaq"/><path class="u2lqqn7tv"/><path class="levsxzrys"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:book-open-check"} {...others} />);
}

export default Component;
