import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/juaejabdt.css';
import '../../css/x/x3yk0tb9f.css';
import '../../css/r/r0lclwt8z.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="juaejabdt"/><path class="x3yk0tb9f"/><path class="r0lclwt8z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:nft-duo-solid"} {...others} />);
}

export default Component;
