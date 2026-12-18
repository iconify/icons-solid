import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gef6fvlte.css';
import '../../css/z/z7jo24bzs.css';
import '../../css/w/w1wsodb5g.css';
import '../../css/e/e011o02hw.css';
import '../../css/n/np_14ub8n.css';
import '../../css/y/yp5qw8hvt.css';
import '../../css/p/p56u7bbcx.css';
import '../../css/o/oq-dqbbdj.css';
import '../../css/v/v51-r6bag.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gef6fvlte"/><path class="z7jo24bzs"/><path class="w1wsodb5g"/><path class="e011o02hw"/><path class="np_14ub8n"/><path class="yp5qw8hvt"/><path class="p56u7bbcx"/><path class="oq-dqbbdj"/><path class="v51-r6bag"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:sunrise"} {...others} />);
}

export default Component;
