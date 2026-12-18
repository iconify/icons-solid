import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rr_s9zbpz.css';
import '../../css/d/d1w_m5bmr.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="rr_s9zbpz"/><path class="d1w_m5bmr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:eye-off-solid"} {...others} />);
}

export default Component;
