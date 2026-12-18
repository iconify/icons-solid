import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p7w6p05oa.css';
import '../../css/g/gk6gwcc2y.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="p7w6p05oa"/><path class="gk6gwcc2y"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:pencil-edit-swoosh-duo-solid"} {...others} />);
}

export default Component;
