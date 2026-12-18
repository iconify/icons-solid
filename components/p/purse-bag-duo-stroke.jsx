import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/ubtv0acof.css';
import '../../css/v/villgb22d.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ubtv0acof"/><path class="villgb22d"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:purse-bag-duo-stroke"} {...others} />);
}

export default Component;
