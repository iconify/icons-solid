import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/ajg-bobgb.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="ajg-bobgb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:tired-face-with-sweat-in-circle-outline"} {...others} />);
}

export default Component;
