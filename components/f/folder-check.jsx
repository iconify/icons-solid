import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sgz09b85j.css';
import '../../css/p/pv165b9hq.css';
import '../../css/y/yby38ep8t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="sgz09b85j"/><path class="pv165b9hq"/><path class="yby38ep8t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:folder-check"} {...others} />);
}

export default Component;
