import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fv2s7rpsh.css';
import '../../css/g/ghtlj_brh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="fv2s7rpsh"/><path class="ghtlj_brh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:pencil-edit-swoosh-duo-stroke"} {...others} />);
}

export default Component;
