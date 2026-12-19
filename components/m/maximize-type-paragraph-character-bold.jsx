import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/uas-7gbrc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="uas-7gbrc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:maximize-type-paragraph-character-bold"} {...others} />);
}

export default Component;
