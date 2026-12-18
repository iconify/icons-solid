import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x8ilz6bdy.css';
import '../../css/d/d6-wtrbnx.css';
import '../../css/z/z0hx5g0ms.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="x8ilz6bdy"/><path class="d6-wtrbnx"/><path class="z0hx5g0ms"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:git-branch-duo-stroke"} {...others} />);
}

export default Component;
