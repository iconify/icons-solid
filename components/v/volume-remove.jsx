import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/v/v9gu1ac_w.css';
import '../../css/n/ng3dv4b7i.css';
import '../../css/i/iqq-2zk9u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="v9gu1ac_w"/><path class="ng3dv4b7i"/><path class="iqq-2zk9u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:volume-remove"} {...others} />);
}

export default Component;
