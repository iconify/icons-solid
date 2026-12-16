import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b-puowbze.css';
import '../../css/g/gxsbi2bur.css';
import '../../css/f/f_2bde1jq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="b-puowbze wm-k"/><path class="gxsbi2bur wm-k"/><path class="f_2bde1jq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:sleigh"} {...others} />);
}

export default Component;
