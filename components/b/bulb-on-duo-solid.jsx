import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/v4v20lblo.css';
import '../../css/b/b0b9fjnfl.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="v4v20lblo"/><path class="b0b9fjnfl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:bulb-on-duo-solid"} {...others} />);
}

export default Component;
