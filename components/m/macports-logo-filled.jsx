import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gtz07l72y.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gtz07l72y"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:macports-logo-filled"} {...others} />);
}

export default Component;
