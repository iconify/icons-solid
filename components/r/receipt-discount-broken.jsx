import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zggie-bju.css';
import '../../css/j/jz4cpibsf.css';
import '../../css/f/fawrg7bdj.css';
import '../../css/q/qd_-lobrj.css';
import '../../css/y/yltgegbrx.css';
import '../../css/l/l5kfq4lzw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zggie-bju"/><path class="jz4cpibsf"/><path class="fawrg7bdj"/><path class="qd_-lobrj"/><path class="yltgegbrx"/><path class="l5kfq4lzw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-discount-broken"} {...others} />);
}

export default Component;
