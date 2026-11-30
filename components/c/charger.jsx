import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wu4453b5n.css';
import '../../css/j/jt8052e0j.css';
import '../../css/h/hmyxw1f7w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wu4453b5n"/><path class="jt8052e0j"/><path class="hmyxw1f7w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:charger"} {...others} />);
}

export default Component;
