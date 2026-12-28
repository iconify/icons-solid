import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sfv0vccia.css';
import '../../css/y/ydto6objr.css';
import '../../css/q/q4mo79bfe.css';
import '../../css/u/u7tzk5s2c.css';
import '../../css/b/b8z8v52qn.css';
import '../../css/m/mlptdo6fo.css';
import '../../css/k/k9dljnb-f.css';
import '../../css/f/f9tzveb5k.css';
import '../../css/c/cfscgbb9f.css';
import '../../css/p/p-gyn0tdn.css';
import '../../css/w/w3uzwnq7i.css';
import '../../css/f/fokflbuft.css';
import '../../css/t/tb9dxrb0j.css';
import '../../css/l/ls85zxlci.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="sfv0vccia"/><path class="ydto6objr"/><path class="q4mo79bfe"/><path class="u7tzk5s2c"/><path class="b8z8v52qn"/><path class="mlptdo6fo"/><path class="k9dljnb-f"/><path class="f9tzveb5k"/><path class="cfscgbb9f"/><path class="p-gyn0tdn"/><path class="w3uzwnq7i"/><path class="fokflbuft"/><path class="tb9dxrb0j"/><path class="ls85zxlci"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:gu-4x3"} {...others} />);
}

export default Component;
