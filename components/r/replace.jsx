import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/i/iuo9psbmv.css';
import '../../css/k/kkv6aybch.css';
import '../../css/d/dglk6bbxq.css';
import '../../css/e/e9rqq1bnv.css';
import '../../css/u/udxuhx4ax.css';
import '../../css/x/xjlwz4bcv.css';
import '../../css/g/g91w9yjub.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="iuo9psbmv"/><path class="kkv6aybch"/><path class="dglk6bbxq"/><path class="e9rqq1bnv"/><path class="udxuhx4ax"/><path class="xjlwz4bcv"/><path class="g91w9yjub"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:replace"} {...others} />);
}

export default Component;
