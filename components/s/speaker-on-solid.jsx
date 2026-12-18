import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/opkiv2bbw.css';
import '../../css/r/r_t2okfoh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="opkiv2bbw"/><path clip-rule="evenodd" class="r_t2okfoh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:speaker-on-solid"} {...others} />);
}

export default Component;
