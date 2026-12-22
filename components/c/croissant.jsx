import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/u/uq_ug3sil.css';
import '../../css/p/p18i1c4kh.css';
import '../../css/o/obc795b1t.css';
import '../../css/n/nboz8cbzu.css';
import '../../css/c/cql2z13kv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="uq_ug3sil"/><path class="p18i1c4kh"/><path class="obc795b1t"/><path class="nboz8cbzu"/><path class="cql2z13kv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:croissant"} {...others} />);
}

export default Component;
