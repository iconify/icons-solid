import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pxrysn_4v.css';
import '../../css/b/b2j379b-i.css';
import '../../css/v/vm0ux6-2q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="pxrysn_4v"/><path class="b2j379b-i"/><path class="vm0ux6-2q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:user-shield"} {...others} />);
}

export default Component;
