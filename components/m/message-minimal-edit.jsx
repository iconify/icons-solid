import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/d/ddybnvz5q.css';
import '../../css/k/k7eiyqlto.css';
import '../../css/g/g4xhydbgt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="ddybnvz5q"/><path class="k7eiyqlto"/><path class="g4xhydbgt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:message-minimal-edit"} {...others} />);
}

export default Component;
