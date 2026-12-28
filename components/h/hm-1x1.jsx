import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/v72wjjzip.css';
import '../../css/z/zxtzfcbwu.css';
import '../../css/m/myi-9yufn.css';
import '../../css/p/p5iiwl7lj.css';
import '../../css/b/bb2ifdqfr.css';
import '../../css/a/a9gajpuni.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="v72wjjzip"/><path class="zxtzfcbwu"/><path class="myi-9yufn"/><path class="p5iiwl7lj"/><path class="bb2ifdqfr"/><path class="a9gajpuni"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:hm-1x1"} {...others} />);
}

export default Component;
