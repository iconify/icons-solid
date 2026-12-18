import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lkfgyab7i.css';
import '../../css/e/ejaiyqb8u.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lkfgyab7i"/><path class="ejaiyqb8u"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:plus-square-duo-stroke"} {...others} />);
}

export default Component;
