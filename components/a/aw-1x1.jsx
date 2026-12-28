import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/blwzpdb9j.css';
import '../../css/u/uej2gqr3v.css';
import '../../css/v/vafiluwli.css';
import '../../css/q/qqny4jbig.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="blwzpdb9j"/><path class="uej2gqr3v"/><path class="vafiluwli"/><path class="qqny4jbig"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:aw-1x1"} {...others} />);
}

export default Component;
