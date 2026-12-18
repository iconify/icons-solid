import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/urbv3hp-q.css';
import '../../css/t/tpl7lkb7f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="urbv3hp-q"/><path class="tpl7lkb7f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shrink"} {...others} />);
}

export default Component;
