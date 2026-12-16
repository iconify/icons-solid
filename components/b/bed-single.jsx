import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/eaor60yyq.css';
import '../../css/l/l0z3vfbat.css';
import '../../css/f/f44zcebur.css';
import '../../css/n/n3gxjn_7r.css';
import '../../css/g/g7ccaubbj.css';
import '../../css/n/nfetjcbnz.css';
import '../../css/p/pw9s5sblk.css';
import '../../css/a/aukak2b9d.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="eaor60yyq wm-shadow"/><path class="l0z3vfbat wm-k"/><path class="f44zcebur wm-k"/><path class="n3gxjn_7r wm-k"/><path class="g7ccaubbj wm-k"/><path class="nfetjcbnz wm-shine"/><path class="pw9s5sblk wm-k"/><path class="aukak2b9d wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-plush:bed-single"} {...others} />);
}

export default Component;
