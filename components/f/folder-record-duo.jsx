import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/adn85d_tr.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vkm-4cl5e.css';
import '../../css/h/h2rrp16sc.css';
import '../../css/w/wmk7z4qdx.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="adn85d_tr secondary"/><g class="dt0cm9dhy primary"><path class="vkm-4cl5e"/><path class="h2rrp16sc"/><path class="wmk7z4qdx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:folder-record-duo"} {...others} />);
}

export default Component;
