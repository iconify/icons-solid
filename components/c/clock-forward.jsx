import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i7iwaxteo.css';
import '../../css/i/iaauwdbgr.css';
import '../../css/z/zyte5etaf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="i7iwaxteo"/><path class="iaauwdbgr"/><path class="zyte5etaf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:clock-forward"} {...others} />);
}

export default Component;
