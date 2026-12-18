import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cwrerl36a.css';
import '../../css/s/s7pkstbec.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cwrerl36a"/><path class="s7pkstbec"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:folder-duo-stroke"} {...others} />);
}

export default Component;
