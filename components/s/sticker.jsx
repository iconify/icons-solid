import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/f68-5xb0r.css';
import '../../css/i/is0c36a9d.css';
import '../../css/v/vhzbahb6n.css';
import '../../css/d/drky1jbfj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="f68-5xb0r"/><path class="is0c36a9d"/><path class="vhzbahb6n"/><path class="drky1jbfj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sticker"} {...others} />);
}

export default Component;
