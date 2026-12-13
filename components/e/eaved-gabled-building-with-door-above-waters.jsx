import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zsbb3ckyr.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="zsbb3ckyr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:eaved-gabled-building-with-door-above-waters"} {...others} />);
}

export default Component;
