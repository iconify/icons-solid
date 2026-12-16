import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h5jielm5b.css';
import '../../css/t/t16gozblo.css';
import '../../css/w/wy1bdbc1j.css';
import '../../css/u/un1k-jmws.css';
import '../../css/q/qzvwkpb4c.css';
import '../../css/n/nkumzh02t.css';
import '../../css/k/k48p8ic7i.css';
import '../../css/f/fvpi1migu.css';
import '../../css/s/s3n4ombwa.css';
import '../../css/x/xq4-pccjn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="h5jielm5b wm-shadow"/><path class="t16gozblo wm-k"/><path class="wm-k wy1bdbc1j"/><path class="un1k-jmws wm-k"/><path class="qzvwkpb4c wm-k"/><path class="nkumzh02t wm-k"/><path class="k48p8ic7i wm-shine"/><path class="fvpi1migu wm-k"/><path class="s3n4ombwa wm-k"/><path class="wm-s xq4-pccjn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:whale"} {...others} />);
}

export default Component;
