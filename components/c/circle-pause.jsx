import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xxuwh5b6a.css';
import '../../css/p/pqeawkb4w.css';
import '../../css/v/v-jx8vi_s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="xxuwh5b6a"/><path transform="matrix(.5 0 0 .5 6 6)" class="pqeawkb4w"/><path transform="matrix(.5 0 0 .5 6 6)" class="v-jx8vi_s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:circle-pause"} {...others} />);
}

export default Component;
