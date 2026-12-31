import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/autw5jbvn.css';
import '../../css/p/pv165b9hq.css';
import '../../css/d/dk423_bnt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="autw5jbvn"/><path class="pv165b9hq"/><path class="dk423_bnt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:folder-search"} {...others} />);
}

export default Component;
