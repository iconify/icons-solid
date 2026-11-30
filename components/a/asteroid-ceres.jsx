import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zqb5ei89x.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zqb5ei89x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"esoteric:asteroid-ceres"} {...others} />);
}

export default Component;
