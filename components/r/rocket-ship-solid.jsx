import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/biu570bmk.css';
import '../../css/q/qu3kj28zf.css';
import '../../css/y/yyax_gd7w.css';
import '../../css/v/v4zcpycnl.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="biu570bmk"/><path class="qu3kj28zf"/><path class="yyax_gd7w"/><path class="v4zcpycnl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:rocket-ship-solid"} {...others} />);
}

export default Component;
