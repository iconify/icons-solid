import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xgj0knb3l.css';
import '../../css/s/sidjo67ae.css';
import '../../css/b/bvvxw0b7t.css';
import '../../css/e/ejg89inbh.css';
import '../../css/n/n-cg12b3q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xgj0knb3l"/><path class="sidjo67ae"/><path class="bvvxw0b7t"/><path class="ejg89inbh"/><path class="n-cg12b3q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brush-square-broken"} {...others} />);
}

export default Component;
