import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/l/l7-tzr0ns.css';
import '../../css/m/mc3rmm98y.css';
import '../../css/b/b_6l-1b5w.css';
import '../../css/t/tcjeb3cxm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="l7-tzr0ns"/><path class="mc3rmm98y"/><path class="b_6l-1b5w"/><path class="tcjeb3cxm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:whistle"} {...others} />);
}

export default Component;
