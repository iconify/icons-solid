import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fykecccob.css';
import '../../css/r/rgbgd3bes.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="fykecccob"/><path clip-rule="evenodd" class="rgbgd3bes"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:eye-on-solid"} {...others} />);
}

export default Component;
