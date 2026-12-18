import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cdzablb1r.css';
import '../../css/h/h896--bkz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cdzablb1r"/><path class="h896--bkz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:apple-logo-duo-solid"} {...others} />);
}

export default Component;
