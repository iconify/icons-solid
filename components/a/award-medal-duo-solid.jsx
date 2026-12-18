import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rbqe4xb4p.css';
import '../../css/i/igmt3dtoc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rbqe4xb4p"/><path class="igmt3dtoc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:award-medal-duo-solid"} {...others} />);
}

export default Component;
