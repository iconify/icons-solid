import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ozjce3ydu.css';
import '../../css/g/gkypcoxmf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ozjce3ydu"/><path class="gkypcoxmf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:star-duo-stroke"} {...others} />);
}

export default Component;
