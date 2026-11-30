import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cf_75jbrh.css';
import '../../css/h/hig4cz66t.css';
import '../../css/f/f_d7t571p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="cf_75jbrh"/><path class="hig4cz66t"/><path class="f_d7t571p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:video-library"} {...others} />);
}

export default Component;
